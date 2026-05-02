import { Command } from 'commander'
import { generateQRCode } from './qr'

const program = new Command()

program
	.name('qr-cli')
	.description('Генератор QR-кодов для терминала')
	.version('1.0.0')

program
	.command('generate <text>')
	.description('Сгенерировать QR-код из текста или ссылки')
	.option(
		'--size <number>',
		'Размер матрицы QR-кода (версия 1-40)',
		(val: string) => {
			const num = parseInt(val, 10)
			if (isNaN(num) || num < 1 || num > 40) {
				console.error('Ошибка: размер должен быть числом от 1 до 40')
				process.exit(1)
			}
			return num
		},
	)
	.action(async (text: string, options: { size?: number }) => {
		try {
			const qr = await generateQRCode(text, { size: options.size })
			console.log(qr)
		} catch (error) {
			if (error instanceof Error) {
				console.error(`Ошибка: ${error.message}`)
			} else {
				console.error('Ошибка: Неизвестная ошибка при генерации QR-кода')
			}
			process.exit(1)
		}
	})

program.on('command:*', () => {
	console.error('Ошибка: Укажите текст или ссылку.')
	program.help({ error: true })
})

if (process.argv.length <= 2) {
	console.error('Ошибка: Укажите текст или ссылку.')
	program.outputHelp({ error: true })
	process.exit(1)
}

program.parse(process.argv)
