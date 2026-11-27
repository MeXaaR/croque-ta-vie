export function AlivioLogo({ className = "" }: { className?: string }) {
  return <img className={`alivio-wordmark ${className}`.trim()} src="/images/alivio.svg" alt="ALIVIO" width="269" height="118" />;
}
