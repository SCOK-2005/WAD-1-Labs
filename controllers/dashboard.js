'use strict'

import logger from "../utils/logger.js";

const playlist = [
    {
        id: 1,
        title: "Piano Sonata No. 3",
        artist: "Beethoven" 
    },
    {
        id: 2,
        title: "dogs Sonata No. 3",
        artist: "mee" 
    },
    {
        id: 3,
        title: "cats Sonata No. 3",
        artist: "balatro" 
    }
]

const dashboard = {
    createView(request, response) {
        logger.info("Dashboard page loading!")
        logger.debug("Loading the playlist", playlist)
        response.json(playlist)
    },
}

export default dashboard