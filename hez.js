const axios = require('axios')
const cheerio = require('cheerio')

async function scrape(url) {
    const { data } = await axios.get(url)
    const $ = cheerio.load(data)

    const result = []

    $('section.ls article.ls2').each((_, el) => {
        const title = $(el).find('.ls2j h3 a').text().trim()
        const thumbnail = $(el).find('.ls2v img').attr('data-src') || $(el).find('.ls2v img').attr('src')
        const chapter = $(el).find('.ls2l').text().trim()

        if (title && thumbnail && chapter) {
            result.push({
                title,
                thumbnail,
                chapter
            })
        }
    })

    console.log(result)
}

scrape('https://komiku.org/')
