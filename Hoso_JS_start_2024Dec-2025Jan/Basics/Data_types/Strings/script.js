/* A JavaScript string is zero or more characters written inside quotes. */

// We can use singe or double quotes. There is no difference, but...

let template = document.getElementById("templateLiterals");
let doc = document.getElementById("explanation");
let ntg = document.getElementById("nothing");
let text = "You'll need to use different type of quote for the inside text";
let text2 = "If you need to use \"the same quote as for string\" you can use <b>backslash</b> and the symbol you need ";
let text3 = "There are more excape characters you'll see "

let txtln = "Aleksanyan";

doc.innerHTML = "<p>" + text + "</p>" +
    "<p>" + text2 + "</p>" + "<p>" + text3 + "</p>";

ntg.innerHTML = "<p> The <u>" + txtln + "</u> surname has " + txtln.length + " letters(characters/length)</p>"


////////////////////////////////////////////////////////////////////////////////////////////////

/* Template strings */

template.innerHTML = `
    <h3>Template literals</h3>
    <p>For Template Literals we use backsticks${"(` `)"}</p>
    <p>They give us some opportunities</p>
    <p>We can write code inside string by using ${"${JavaScript expression.}"}</p>
    <p>And also for next line we don't need to use \\n</p>
    <p>We can also call js function inside template literals</p>
`;