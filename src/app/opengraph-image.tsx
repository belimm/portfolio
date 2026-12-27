import { ImageResponse } from 'next/og';
import { getContent } from '../lib/content';

/**
 * The preview image shown when the site is shared (Open Graph and Twitter cards).
 * Drawn from the profile saved in /admin, so the name and role never go out of date.
 */
export const alt = 'Berk Limoncu';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

const SITE = 'belim.dev';
// The site's dark theme (globals.css).
const PAPER = 'linear-gradient(180deg, #1b1916 0%, #141311 45%, #0f0e0d 100%)';
const INK = '#ede8dd';
const INK_SOFT = '#bcb5a7';
const MUTED = '#8b8476';
const LEMON = '#e8cf45';

export default async function OpengraphImage() {
   const { profile } = await getContent('en');

   return new ImageResponse(
      (
         <div
            style={{
               width: '100%',
               height: '100%',
               display: 'flex',
               flexDirection: 'column',
               justifyContent: 'space-between',
               padding: '72px 80px',
               backgroundColor: '#141311',
               backgroundImage: PAPER,
               color: INK,
            }}>
            <div style={{ display: 'flex', fontSize: 30, color: MUTED }}>{profile.role}</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
               <div style={{ display: 'flex', fontSize: 116, lineHeight: 1, letterSpacing: '-0.03em' }}>
                  {profile.name}
               </div>
               <div style={{ display: 'flex', width: 120, height: 10, marginTop: 40, backgroundColor: LEMON }} />
            </div>
            <div style={{ display: 'flex', fontSize: 30, color: INK_SOFT }}>{SITE}</div>
         </div>
      ),
      size
   );
}
