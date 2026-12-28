// Contested papers: `competing_evidence` lists other studies that point a different way.

// The competing studies worth showing (each needs at least a title or a relationship).
export function competingFor(paper) {
  const list = Array.isArray(paper.competing_evidence) ? paper.competing_evidence : []
  return list.filter((item) => item && (item.title || item.relationship))
}

// The paper's own limitations that mention samples or conditions, word for word.
// They explain why studies can disagree.
export function whyTheyDiffer(paper) {
  const list = Array.isArray(paper.limitations) ? paper.limitations : []
  return list.filter((line) => typeof line === 'string' && /\b(samples?|conditions?)\b/i.test(line))
}
