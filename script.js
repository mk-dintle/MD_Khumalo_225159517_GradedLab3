//Author: MD Khumalo_225159517

document.getElementById("Execute").addEventListener("click", function() {
    let sentence = document.getElementById("sentence").value;
    let cleanedsentence = sentence.replace(/[^a-zA-Z\s]/g, "");
    let wordArray = cleanedsentence.split(" ").filter(word=>word !=="");
    let wordCounter = wordArray.length;

    document.getElementById("sent-count").value = wordCounter;

    let result = "";

    for (let x = 0; x < wordArray.length; x++)
    {result += "<u>" + wordArray[x] +" " + "</u>";}


    document.getElementById("words").innerHTML = result;

    document.getElementById("count").innerHTML = "Number of words: " + wordCounter});
