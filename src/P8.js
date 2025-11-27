let score = prompt("Enter your result score");

if(score <0 || score >100){alert("Invalid")}
else if (score<40){alert("Fail")}
else if(score<60){alert("Pass")}
else if(score<80){alert("Good")}
else{alert("Excellent")};
