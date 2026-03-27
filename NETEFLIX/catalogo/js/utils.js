window.getYouTubeId = function(url) {
    if (!url) return "7RUA0IOfar8";
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop();
};

window.getRandomMatchScore = function() {
    return Math.floor(Math.random() * 20 + 80);
};

window.getRandomDuration = function(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
};

window.getRandomAgeBadge = function() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
};
