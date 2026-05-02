import QRCode from 'qrcode'

export interface QROptions {
	size?: number
}

export async function generateQRCode(
	text: string,
	options?: QROptions,
): Promise<string> {
	if (!text || text.trim() === '') {
		throw new Error('Текст для генерации QR-кода не может быть пустым')
	}

	const qrOptions: QRCode.QRCodeToStringOptions = {
		type: 'terminal',
	}

	if (options?.size) {
		const version = Math.min(Math.max(options.size, 1), 40)
		qrOptions.version = version
	}

	try {
		const result = await QRCode.toString(text, qrOptions)
		return result
	} catch (error) {
		if (error instanceof Error) {
			if (
				error.message.includes('too long') ||
				error.message.includes('capacity')
			) {
				throw new Error(
					`Текст слишком длинный для QR-кода${options?.size ? ` с размером ${options.size}` : ''}. Попробуйте сократить или увеличить размер.`,
				)
			}
			throw error
		}
		throw new Error('Неизвестная ошибка при генерации QR-кода')
	}
}
