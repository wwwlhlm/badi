'use client';
import { useState, useEffect } from 'react';

export interface BadiEntry {
  poiid: string;
  title: string;
  tempWater: number | null;
  isOpen: boolean;
  url: string;
}

// Stadt Zürich open data – Wassertemperaturen Freibäder
// https://data.stadt-zuerich.ch/dataset/wassertemperaturen-freibaeder
const API_URL = 'https://www.stadt-zuerich.ch/stzh/bathdatadownload';

function parseXML(text: string): BadiEntry[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'text/xml');
  return Array.from(doc.querySelectorAll('bath'))
    .map(b => {
      const tempRaw = b.querySelector('temperatureWater')?.textContent?.trim() ?? '';
      const tempParsed = parseInt(tempRaw, 10);
      return {
        poiid:     b.querySelector('poiid')?.textContent?.trim() ?? '',
        title:     b.querySelector('title')?.textContent?.trim() ?? '',
        tempWater: tempRaw && !isNaN(tempParsed) ? tempParsed : null,
        isOpen:    b.querySelector('openClosedTextPlain')?.textContent?.trim() === 'offen',
        url:       b.querySelector('urlPage')?.textContent?.trim() ?? '',
      };
    })
    .filter(b => b.poiid && b.title);
}

export function useBadiData() {
  const [badis, setBadis] = useState<BadiEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(API_URL)
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(text => {
        if (cancelled) return;
        setBadis(parseXML(text));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  return { badis, loading, error };
}
