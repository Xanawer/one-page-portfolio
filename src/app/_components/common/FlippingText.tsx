type Props = {
  id?: string;
  text: string;
  href: string;
};

export default function FlipLink({ id, text, href }: Props) {
  return (
    <h2 id={id} className="w-fit max-w-full">
      <a
        href={href}
        aria-label={text}
        className="flip-link relative block w-fit max-w-full overflow-hidden text-4xl font-black whitespace-nowrap uppercase sm:text-5xl lg:text-6xl"
        style={{ lineHeight: 0.8 }}
      >
        <span aria-hidden="true">
          {Array.from(text, (letter, index) => (
            <span
              key={index}
              data-letter={letter}
              style={{ transitionDelay: `${index * 25}ms` }}
            >
              {letter}
            </span>
          ))}
        </span>
      </a>
    </h2>
  );
}
