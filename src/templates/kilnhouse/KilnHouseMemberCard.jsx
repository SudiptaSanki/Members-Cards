import { useState, useRef, useCallback } from 'react';
import KilnHouseFrame from './KilnHouseFrame';
import { buildRenderSpec } from './cardArt';
import { renderCardToBlob, downloadBlob } from '../../utils/renderCard';
import FofImageCropper from '../fof-kolkata/FofImageCropper';
import './KilnHouseMemberCard.css';

/* KilnHouse member card page. Image-first canvas download, no html2canvas. */
export default function KilnHouseMemberCard() {
  const [userPhoto, setUserPhoto] = useState(null);
  const [rawImage, setRawImage] = useState(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const readFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setRawImage(e.target.result);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) readFile(file);
    e.target.value = '';
  }, [readFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFile(file);
  }, [readFile]);

  /* Keyboard activation for the drop zone: it is a focusable
     role="button", so Enter/Space must open the file picker just
     like a click does. */
  const handleDropZoneKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  }, []);

  const handleRemovePhoto = useCallback(() => {
    setUserPhoto(null);
  }, []);

  /* Download handler — canvas render of the same layers as the
     preview (artwork → photo → texts → overlay) at full 3× size. */
  const handleDownload = useCallback(async () => {
    if (!userPhoto) return;
    setIsDownloading(true);
    try {
      const blob = await renderCardToBlob(buildRenderSpec(userPhoto, name, role));
      if (!blob) {
        alert('Could not generate image. Please try again.');
        return;
      }
      downloadBlob(blob, 'kilnhouse-member-card.png');
    } catch (err) {
      console.error('Download error:', err);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  }, [userPhoto, name, role]);

  return (
    <div className="kilnhouse-page app no-pull-refresh">
      {/* Cropper Modal (shared with the FOF template) */}
      {rawImage && (
        <FofImageCropper
          image={rawImage}
          onCropComplete={(croppedImg) => {
            setUserPhoto(croppedImg);
            setRawImage(null);
          }}
          onCancel={() => setRawImage(null)}
        />
      )}

      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">KilnHouse</h1>
        <p className="app-subtitle">Pottery studio — make your member card</p>
      </header>

      {/* Main content */}
      <main className="app-main">
        {/* Frame preview */}
        <section className="preview-section">
          <KilnHouseFrame
            userPhoto={userPhoto}
            name={name}
            role={role}
            onRemovePhoto={handleRemovePhoto}
          />
        </section>

        {/* Controls */}
        <section className="upload-section">
          {/* Identity inputs */}
          <div className="kh-field">
            <label className="kh-field-label" htmlFor="kh-name">Your name</label>
            <input
              id="kh-name"
              className="kh-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rosa Mendes"
              maxLength={26}
              autoComplete="off"
            />
          </div>
          <div className="kh-field">
            <label className="kh-field-label" htmlFor="kh-role">Your studio role</label>
            <input
              id="kh-role"
              className="kh-input"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Wheel Thrower · Glaze Crew"
              maxLength={30}
              autoComplete="off"
            />
          </div>

          {/* Drag & drop zone */}
          <div
            className={`drop-zone ${isDragging ? 'drop-zone--active' : ''} ${userPhoto ? 'drop-zone--has-photo' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={handleDropZoneKeyDown}
            role="button"
            tabIndex={0}
            aria-label="Upload member photo"
          >
            {userPhoto ? (
              <div className="drop-zone-success">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
                <span>Photo added — tap to change</span>
              </div>
            ) : (
              <div className="drop-zone-prompt">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17,8 12,3 7,8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span className="drop-zone-text">
                  {isDragging ? 'drop file to upload…' : 'tap to upload or drag & drop'}
                </span>
                <span className="drop-zone-hint">JPG, PNG, HEIC — any size, any ratio</span>
              </div>
            )}
          </div>

          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden-input"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden-input"
          />

          {/* Camera button (mobile) */}
          <button
            type="button"
            className="btn btn-camera"
            onClick={() => cameraInputRef.current?.click()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            Take a Photo
          </button>

          {/* Action buttons */}
          <div className="action-buttons">
            <button
              type="button"
              className="btn btn-download"
              onClick={handleDownload}
              disabled={!userPhoto || isDownloading}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {isDownloading ? 'rendering…' : 'Download Card'}
            </button>

            {userPhoto && (
              <button type="button" className="btn btn-reset" onClick={handleRemovePhoto}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Remove Photo
              </button>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>KilnHouse — a fictional pottery studio. Template demo for MembersCards.</p>
      </footer>
    </div>
  );
}
