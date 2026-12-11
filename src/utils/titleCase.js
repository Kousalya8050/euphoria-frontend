// "What is it?" -> "What Is It?", "Therapy or self-help" -> "Therapy or Self-Help".
// Small joining words stay lowercase unless they come first.
const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "the", "to", "vs", "via"]);

const capitalize = (w) => w.charAt(0).toUpperCase() + w.slice(1);

export const titleCase = (text) =>
  String(text)
    .split(" ")
    .map((word, i) => {
      if (i > 0 && SMALL.has(word.toLowerCase())) return word.toLowerCase();
      return word.split("-").map(capitalize).join("-");
    })
    .join(" ");

export default titleCase;
