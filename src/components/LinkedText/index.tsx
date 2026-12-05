import { Fragment } from 'react';

// markdown-style link: [label](url)
const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/;

type Props = {
  text: string;
}

/**
 * Renders a text that may contain markdown-style links,
 * turning each `[label](url)` into a link that opens in a new tab.
 */
function LinkedText({ text }: Props) {
  // with capture groups, split returns [text, label, url, text, label, url, ..., text]
  const parts = text.split(LINK_PATTERN);

  return parts.map((part, index) => {
    switch (index % 3) {
      case 0:
        return <Fragment key={index}>{part}</Fragment>;
      case 1:
        return <a key={index} href={parts[index + 1]} target="_blank">{part}</a>;
      default:
        return null;
    }
  });
}

export default LinkedText;
