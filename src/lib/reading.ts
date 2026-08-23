export function estimateReadingMinutes(content: string): number {
  const plain = content.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`\[\]()~-]/g, ' ');
  const chineseCharacters = plain.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const englishWords = plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  return Math.max(1, Math.ceil(chineseCharacters / 400 + englishWords / 200));
}
