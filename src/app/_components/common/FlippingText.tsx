type Props = {
  text: string;
  href: string;
};

export default function FlipLink({ text, href }: Props) {
  return (
    <a
      href={href}
      aria-label={text}
      className="flip-link relative block w-fit max-w-full overflow-hidden whitespace-nowrap text-4xl font-black uppercase sm:text-5xl lg:text-6xl"
      style={{ lineHeight: 0.8 }}
    >
      <div aria-hidden="true">
        {Array.from(text, (letter, index) => (
          <span
            key={index}
            data-letter={letter}
            style={{ transitionDelay: `${index * 25}ms` }}
          >
            {letter}
          </span>
        ))}
      </div>
    </a>
  );
}
