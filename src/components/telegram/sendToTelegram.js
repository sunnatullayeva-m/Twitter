export async function sendToTelegram(text) {
    const BOT_TOKEN = '8773104839:AAHM2vA3KW1QR8_IlZQYtjqwjb-lIZUgrOQ'
    const  CHAT_ID = 5188152723

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`

    await fetch(url, {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
}