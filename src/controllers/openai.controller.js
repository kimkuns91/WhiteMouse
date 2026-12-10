const { CHATGPT_API_KEY } = require('../common')

const OpenAI = require('openai');

exports.chatAi = async (req, res) => {
    const { chat } = req.body
    const openai = new OpenAI({ apiKey: CHATGPT_API_KEY })
    await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages : [{
            role: 'user', 
            content : chat
        }],
    })
    .then(result => {
        console.log(result.choices[0].message)
        res.json(result.choices[0].message)
    }
    ).catch(err => console.error('Error calling ChatGPT API:', err))
}
