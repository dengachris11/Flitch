'use client';

import { useState } from 'react';

const platforms = ['TikTok', 'Instagram', 'Facebook', 'YouTube'];

function isDirectVideo(url: URL) {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url.pathname + url.search);
}

export default function Home() {
  const [link, setLink] = useState('');
  const [message, setMessage] = useState('');
  const [directUrl, setDirectUrl] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');
    setDirectUrl('');
    let parsed: URL;
    try { parsed = new URL(link.trim()); }
    catch { setMessage('Enter a valid full URL beginning with https://'); return; }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      setMessage('Only secure web links (https://) are supported.'); return;
    }
    if (isDirectVideo(parsed)) {
      setDirectUrl(parsed.toString());
      setMessage('Direct video link detected. Use the button below to open or save it.');
      return;
    }
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const known = ['tiktok.com', 'instagram.com', 'facebook.com', 'fb.watch', 'youtube.com', 'youtu.be'];
    if (known.some(domain => host === domain || host.endsWith('.' + domain))) {
      setMessage('This is a social-platform page link. ClipFetch does not bypass platform restrictions or extract protected streams. Use the platform’s official download/export option, or paste a direct video file URL (MP4, WebM or MOV) that you own or have permission to download.');
    } else {
      setMessage('That link is not a direct video file. Paste a direct MP4, WebM or MOV URL that you are allowed to download.');
    }
  }

  return (
    <main>
      <nav className="nav"><a className="brand" href="#top"><span className="brandIcon">▶</span> ClipFetch</a><span className="navNote">Simple. Fast. Respectful.</span></nav>
      <section className="hero" id="top">
        <div className="pill">VIDEO DOWNLOADER</div>
        <h1>Save videos.<br/><em>Keep the moments.</em></h1>
        <p className="intro">Paste a direct video link to open or save a video you own or have permission to download.</p>
        <form className="downloadBox" onSubmit={handleSubmit}>
          <label htmlFor="video-link">Video URL</label>
          <div className="inputRow"><input id="video-link" type="url" placeholder="Paste your video link here…" value={link} onChange={e => setLink(e.target.value)} required/><button type="submit">Check link <span>→</span></button></div>
          <p className="hint">Supports direct MP4, WebM and MOV file links.</p>
        </form>
        {message && <div className="result" role="status"><strong>{directUrl ? 'Ready to download' : 'Link information'}</strong><p>{message}</p>{directUrl && <a className="saveButton" href={directUrl} target="_blank" rel="noreferrer">Open video ↗</a>}</div>}
        <div className="platforms"><span>Popular platforms</span>{platforms.map(p => <span className="platform" key={p}>{p}</span>)}</div>
      </section>
      <section className="adSpace"><span>ADVERTISEMENT</span><div>Ad placement</div></section>
      <section className="steps"><h2>How it works</h2><div className="cards"><article><b>01</b><h3>Copy a link</h3><p>Copy a direct video file URL that you are authorised to save.</p></article><article><b>02</b><h3>Paste it here</h3><p>Paste the link into the box and check its format.</p></article><article><b>03</b><h3>Save your video</h3><p>Open the video and use your browser’s save option.</p></article></div></section>
      <footer><strong>ClipFetch</strong><p>Only download content you own or have permission to save. Platform terms and copyright rules may apply.</p><span>© {new Date().getFullYear()} ClipFetch</span></footer>
    </main>
  );
}
