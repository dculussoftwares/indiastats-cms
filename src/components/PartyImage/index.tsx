import Image, { type ImageProps } from 'next/image'

const LOGOS = new Set((process.env.PARTY_LOGOS ?? '').split('|'))

type Props = Omit<ImageProps, 'src' | 'alt'> & { party: string; alt?: string }

/** next/image for a party logo; shows the party code when there is no logo file. */
export function PartyImage({ party, alt, width, height, className, onError, ...props }: Props) {
  if (!LOGOS.has(party)) {
    return (
      <span
        title={party}
        className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sm bg-gray-100 text-[9px] font-bold leading-none text-gray-500"
        style={{ width: Number(width), height: Number(height) }}
      >
        {party?.slice(0, 4)}
      </span>
    )
  }
  return (
    <Image
      {...props}
      src={`/images/${party}.png`}
      alt={alt ?? `${party} logo`}
      width={width}
      height={height}
      className={className}
      onError={onError}
    />
  )
}
