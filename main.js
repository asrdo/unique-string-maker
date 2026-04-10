// Applet is using DNA pieces as an example.

const dnaPieces = ["A", "C", "G", "T"];

let myDNA = [];
let sequence;
let isEqual = false;

while (myDNA.length <= 24)
{
    const first = dnaPieces[Math.floor(Math.random() * dnaPieces.length)];
    const second = dnaPieces[Math.floor(Math.random() * dnaPieces.length)];
    const third = dnaPieces[Math.floor(Math.random() * dnaPieces.length)];

    sequence = first + second + third;

    for (let i = 0; i < myDNA.length; i++)
    {
        isEqual = false;

        if (sequence === myDNA[i])
        {
            isEqual = true;
            break;
        }
    }

    if (isEqual)
        continue;

    else
        myDNA.push(sequence);
}

console.log(myDNA);