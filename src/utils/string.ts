export function snakeToSentenceCase (str: string) {
  if (str.length === 0) return str

  const fixedCase = `${str[0]!.toUpperCase()}${str.slice(1).toLowerCase()}`

  return fixedCase.split("_").join(" ")
}
