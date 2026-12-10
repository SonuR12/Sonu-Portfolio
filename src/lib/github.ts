// GitHub API utilities and types
export interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  homepage?: string
  language: string
  created_at: string
  updated_at: string
  size: number
  owner: {
    login: string
    avatar_url: string
  }
}

export interface Contributor {
  login: string
  avatar_url: string
  html_url: string
}

export interface RepoDetails {
  image: string | null
  fullDescription: string
}

// Extract image from README or description text
export const getImageUrl = (text: string): string | null => {
  if (!text) return null

  // Match Markdown image
  const markdownMatch = text.match(/!\[.*?\]$$(.*?)$$/)
  if (markdownMatch) {
    let imageUrl = markdownMatch[1]
    if (imageUrl.includes("github.com") && imageUrl.includes("/blob/")) {
      imageUrl = imageUrl.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/")
    }
    return imageUrl
  }

  // Match direct image URLs
  const urlMatch = text.match(/(https?:\/\/[^\s]+?\.(?:png|jpg|jpeg|gif|svg))/i)
  if (urlMatch) {
    let imageUrl = urlMatch[0]
    if (imageUrl.includes("github.com") && imageUrl.includes("/blob/")) {
      imageUrl = imageUrl.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/")
    }
    return imageUrl
  }

  return null
}

// Fetch repositories from GitHub API
export const fetchRepositories = async (username: string): Promise<Repository[]> => {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`)
    const data = await res.json()
    const excluded = new Set(
      (process.env.NEXT_PUBLIC_BLOCKED_REPOS || "AA-port,old-project,test-repo")
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean)
    )
    return data.filter((repo: Repository) => !excluded.has(repo.name))
  } catch (err) {
    // console.error("Error fetching repos:", err)
    return []
  }
}

// Fetch repository details including README and image
export const fetchRepoDetails = async (repo: Repository): Promise<RepoDetails> => {
  try {
    const readmeRes = await fetch(`https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/main/README.md`)

    let imageUrl = null
    let fullDescription = repo.description

    if (readmeRes.ok) {
      const readmeText = await readmeRes.text()

      // Try to extract image from README text
      imageUrl = getImageUrl(readmeText)

      // Extract description line (first non-heading, non-image)
      const descMatch = readmeText
        .replace(/!\[.*?\]$$.*?$$/g, "")
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0 && !line.startsWith("#"))

      if (descMatch.length > 0) {
        fullDescription = descMatch[0]
          .replace(/\*\*(.*?)\*\*/g, "$1")
          .replace(/\*(.*?)\*/g, "$1")
          .replace(/`(.*?)`/g, "$1")
          .replace(/\[(.*?)\]$$.*?$$/g, "$1")
          .replace(/[#>]/g, "")
          .trim()
      }
    }

    return { image: imageUrl, fullDescription }
  } catch (error) {
    // console.error(`Error fetching details for ${repo.name}:`, error)
    return { image: null, fullDescription: repo.description }
  }
}
