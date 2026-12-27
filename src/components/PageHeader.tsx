interface PageHeaderProps {
  title: string
  lede?: string
}

export default function PageHeader({ title, lede }: PageHeaderProps) {
  return (
    <div className="mb-8 pb-4 border-b border-[#E5E5E5]">
      <h1 className="font-barlow text-4xl sm:text-5xl font-extrabold italic text-[#1A1A1A] leading-[1.2] overflow-visible">
        {title}
      </h1>
      {lede && (
        <p className="font-inter text-sm text-[#666666] mt-2">
          {lede}
        </p>
      )}
    </div>
  )
}
