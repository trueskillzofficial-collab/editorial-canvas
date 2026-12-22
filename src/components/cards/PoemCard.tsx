
interface PoemCardProps {
  title: string;
  theme: string;
  text: string;
  index?: number;
}

const PoemCard = ({ title, theme, text, index = 0 }: PoemCardProps) => (
  <article
    className="reveal card-editorial"
  >
    <span className="text-xs font-medium tracking-[0.2em] uppercase text-gold mb-2 block">{theme}</span>
    <h3 className="text-display text-2xl font-semibold text-foreground mb-4 italic">{title}</h3>
    <div className="divider-gold !mx-0 mb-4" />
    <pre className="text-body text-[1.1rem] md:text-[1.15rem] leading-[1.85] text-foreground/80 whitespace-pre-wrap font-light italic">
      {text}
    </pre>
  </article>
);

export default PoemCard;
