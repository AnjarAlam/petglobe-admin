import html2canvas from "html2canvas"
import { saveAs } from "file-saver"

/**
 * Download an element as an image
 */
export const downloadElementAsImage = async (elementId: string, filename = "id-card.png"): Promise<void> => {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error("Element not found")
    }

    // Wait a bit for any dynamic content to load
    await new Promise((resolve) => setTimeout(resolve, 100))

    const canvas = await html2canvas(element, {
      backgroundColor: "#ffffff",
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true,
      logging: false,
      width: element.offsetWidth,
      height: element.offsetHeight,
    })

    canvas.toBlob(
      (blob) => {
        if (blob) {
          saveAs(blob, filename)
        }
      },
      "image/png",
      1.0,
    )
  } catch (error) {
    console.error("Error downloading image:", error)
    throw error
  }
}

/**
 * Generate a filename for ID card download
 */
export const generateCardFilename = (userName: string): string => {
  const sanitizedName = userName.toLowerCase().replace(/[^a-z0-9]/g, "-")
  const timestamp = new Date().toISOString().split("T")[0]
  return `id-card-${sanitizedName}-${timestamp}.png`
}

/**
 * Download multiple elements as images
 */
export const downloadMultipleElements = async (elements: Array<{ id: string; filename: string }>): Promise<void> => {
  for (const { id, filename } of elements) {
    await downloadElementAsImage(id, filename)
    // Small delay between downloads
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
}
