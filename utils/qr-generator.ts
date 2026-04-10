/**
 * Generate QR code data URL for a given text
 */
export const generateQRCodeDataURL = (text: string, size = 200): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")

    if (!ctx) {
      resolve("")
      return
    }

    canvas.width = size
    canvas.height = size

    // Create QR code using qrcode library
    import("qrcode").then((QRCodeLib) => {
      QRCodeLib.toCanvas(canvas, text, { width: size }, (error) => {
        if (error) {
          resolve("")
        } else {
          resolve(canvas.toDataURL())
        }
      })
    })
  })
}

/**
 * Generate QR code component props
 */
export const getQRCodeProps = (value: string, size = 200) => ({
  value,
  size,
  level: "M" as const,
  includeMargin: true,
})

/**
 * Create user data for QR code
 */
export const createUserQRData = (user: {
  id: string
  name: string
  email: string
  role: string
  phone: string
}) => {
  return JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    timestamp: new Date().toISOString(),
  })
}
