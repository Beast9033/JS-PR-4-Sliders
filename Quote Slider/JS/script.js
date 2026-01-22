const quotes = [
  {
    quote: 'The best way to get started is to quit talking and begin doing.',
    author: 'Walt Disney'
  },
  {
    quote: 'Success is not final, failure is not fatal.',
    author: 'Winston Churchill'
  },
  {
    quote: 'Don’t let yesterday take up too much of today.',
    author: 'Will Rogers'
  },
  {
    quote: 'It always seems impossible until it’s done.',
    author: 'Nelson Mandela'
  },
  { quote: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
  { quote: 'Dream bigger. Do bigger.', author: 'Unknown' },
  {
    quote: 'Hard work beats talent when talent doesn’t work hard.',
    author: 'Tim Notke'
  },
  { quote: 'Everything you can imagine is real.', author: 'Pablo Picasso' },
  {
    quote: 'Do what you can, with what you have, where you are.',
    author: 'Theodore Roosevelt'
  },
  {
    quote: 'If you’re going through hell, keep going.',
    author: 'Winston Churchill'
  }
]

let currQuote = 0

const quoteText = document.getElementById('quoteText')
const quoteAuthor = document.getElementById('quoteAuthor')

quoteText.textContent = quotes[0].quote;
quoteAuthor.textContent = quotes[0].author;

function nextQuote () {
  quoteText.textContent = quotes[currQuote].quote;
  quoteAuthor.textContent = quotes[currQuote].author;
  if (currQuote >= 9 - 1) {
    currQuote = 0;   
  } else {
    currQuote++;
  }


}
  
function prevQuote () {
quoteText.textContent = quotes[currQuote].quote;
  quoteAuthor.textContent = quotes[currQuote].author;
  if (currQuote <= 0) {
    currQuote = 9;
  }else{
    currQuote--;
  }
  
}

setInterval(() => {
  nextQuote();
}, 5000)