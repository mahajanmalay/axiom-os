'use client';

interface DesktopIconProps {
  id: string;
  label: string;
  icon: string;
  onOpen: (id: string) => void;
  isOpen?: boolean;
}

export default function DesktopIcon({ id, label, icon, onOpen, isOpen }: DesktopIconProps) {
  return (
    <div
      className={`desktop-icon ${isOpen ? 'selected' : ''}`}
      onDoubleClick={() => onOpen(id)}
      title={`Double-click to open ${label}`}
    >
      <div className="desktop-icon-img" style={{ position: 'relative' }}>
        {icon}
        {isOpen && (
          <div style={{
            position: 'absolute',
            bottom: '-4px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: 'var(--green)',
            boxShadow: '0 0 6px var(--green)',
          }} />
        )}
      </div>
      <div className="desktop-icon-label">{label}</div>
    </div>
  );
}
