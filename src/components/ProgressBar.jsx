export default function ProgressBar({ current, total }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-1.5 flex-1 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: i < current ? 'var(--navy)' : 'var(--ivoryDeep)',
          }}
        />
      ))}
    </div>
  )
}
