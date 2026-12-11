// ฟังก์ชันเพื่อโหลดฟอนต์
function loadFonts() {
    const fonts = [
        //SukhumvitSet
        new FontFace('SukhumvitSetThin', 'url(../assets/fonts/SukhumvitSet-Thin.woff)'),
        new FontFace('SukhumvitSetText', 'url(../assets/fonts/SukhumvitSet-Text.woff)'),
        new FontFace('SukhumvitSetLight', 'url(../assets/fonts/SukhumvitSet-Light.woff)'),
        new FontFace('SukhumvitSetMedium', 'url(../assets/fonts/SukhumvitSet-Medium.woff)'),
        new FontFace('SukhumvitSetSemiBold', 'url(../assets/fonts/SukhumvitSet-SemiBold.woff)'),
        new FontFace('SukhumvitSetBold', 'url(../assets/fonts/SukhumvitSet-Bold.woff)'),
        new FontFace('SukhumvitSetExtraBold', 'url(../assets/fonts/SukhumvitSet-Extra%20Bold.woff)'),
        //THSarabunNew
        new FontFace('THSarabunRegular', 'url(../assets/fonts/THSarabun.woff)'),
        new FontFace('THSarabunBold', 'url(../assets/fonts/THSarabun-Bold.woff)'),
        new FontFace('THSarabunItalic', 'url(../assets/fonts/THSarabun-Italic.woff)'),
        new FontFace('THSarabunBoldItalic', 'url(../assets/fonts/THSarabun-BoldItalic.woff)'),
        new FontFace('THSarabunNew', 'url(../assets/fonts/THSarabunNew.woff)'),
        new FontFace('THSarabunNewBold', 'url(../assets/fonts/THSarabunNew-Bold.woff)'),
        new FontFace('THSarabunNewItalic', 'url(../assets/fonts/THSarabunNew-Italic.woff)'),
        new FontFace('THSarabunNewBoldItalic', 'url(../assets/fonts/THSarabunNew-BoldItalic.woff)'),
    ];

    // โหลดฟอนต์ทั้งหมดและเพิ่มเข้าไปที่ document
    return Promise.all(fonts.map(font => font.load())).then(function(loadedFonts) {
        loadedFonts.forEach(function(font) {
            document.fonts.add(font);
        });
    });
}

// เรียกใช้ฟังก์ชันเพื่อโหลดฟอนต์หลังจากหน้าเว็บถูกโหลด
window.onload = function() {
    setCurrentDateTime();
    // โหลดฟอนต์และอัปเดตการแสดงผล
    loadFonts().then(function() {
        // ใช้ document.fonts.ready เพื่อให้มั่นใจว่าฟอนต์ถูกโหลดทั้งหมด
        document.fonts.ready.then(function() {
            updateDisplay(); // วาดใหม่ด้วยฟอนต์ที่ถูกต้องหลังจากฟอนต์ถูกโหลดเสร็จ
        });
    }).catch(function() {
        // หากฟอนต์โหลดไม่สำเร็จ จะยังคงแสดงผลได้
        updateDisplay();
    });
};


function setCurrentDateTime() {
    const now = new Date();
    const localDateTime = now.toLocaleString('sv-SE', {
        timeZone: 'Asia/Bangkok',
        hour12: false
    });
    const formattedDateTime = localDateTime.replace(' ', 'T');

    document.getElementById('datetime1').value = formattedDateTime;
    document.getElementById('datetime2').value = formattedDateTime;
    document.getElementById('datetime3').value = formattedDateTime;
    document.getElementById('datetime4').value = formattedDateTime;
}

function padZero(number) {
    return number < 10 ? '0' + number : number;
}

// รูปแบบวันที่และเวลา ช่อง 1-3
function formatDateTime(value) {
    if (!value) return '-';

    const [date, time] = value.split('T');
    const [year, month, day] = date.split('-');
    const [hour, minute, second = '00'] = time.split(':');

    return `${day}/${month}/${year}<br>${hour}:${minute}:${second}`;
}

// รูปแบบวันที่และเวลา ช่อง 4
function formatDateTimeNumber(value) {
    if (!value) return '-';

    const [date, time] = value.split('T');
    const [year, month, day] = date.split('-');
    const [hour, minute, second = '00'] = time.split(':');

    return `${year.slice(-2)}${month}${day}${hour}${minute}${second}`;
}


function updateDisplay() {
    const amount1 = document.getElementById('amount1').value || '-';
    const datetime1 = document.getElementById('datetime1').value;
    const datetime2 = document.getElementById('datetime2').value;
    const datetime3 = document.getElementById('datetime3').value;
    const datetime4 = document.getElementById('datetime4').value;
    const accountname1 = document.getElementById('accountname1').value;
    const accountno1 = document.getElementById('accountno1').value || '-';
    const productname1 = document.getElementById('productname1').value || '-';

    const accountname2 = document.getElementById('accountname2').value;
    const bankname = document.getElementById('bankname').value || '-';
    const accountno2 = document.getElementById('accountno2').value || '-';
    
    const notes = document.getElementById('notes').value || '-';

    const formattedDate1 = formatDateTime(datetime1);
    const formattedDate2 = formatDateTime(datetime2);
    const formattedDate3 = formatDateTime(datetime3);
    const formattedDate4 = formatDateTimeNumber(datetime4);

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    const backgroundImage = new Image();
    backgroundImage.src = '../assets/image/bs/SME_SCB.jpg';
    backgroundImage.onload = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);


// วันที่และเวลา 1
drawText(ctx, `${formattedDate1}`, 866,100,19,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, -0.5);
// วันที่และเวลา 2
drawText(ctx, `${formattedDate2}`, 863,167,19,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, -0.5);
// วันที่และเวลา 3
drawText(ctx, `${formattedDate3}`, 863,214,19,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, -0.5);
// วันที่และเวลา 4
drawText(ctx, `${formattedDate4}`, 645,428,21,'THSarabunNewBold', '#535353', 'left', 20, 1, 0, 0, 800, 0);

drawText(ctx, `0107536000102`, 869,342.5,21,'THSarabunNewBold', '#535353', 'right', 20, 1, 0, 0, 800, 0);

drawText(ctx, `9 ถนนรัชดาภิเษก แขวงจตุจักร เขตจตุจักร จ.กรุงเทพฯ 10900`, 24,392,20.5,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${accountname1}`, 185,428,20.5,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${accountno1}`, 185,475,20.5,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${productname1}`, 185,522,20.5,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${accountname2}`, 124,703,18.3,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${bankname}`, 124,748,18.3,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${accountno2}`, 124,793,18.3,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${amount1}`, 865,702.2,18.5,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, 0);
drawText(ctx, `0.00`, 865,756.2,18.5,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, 0);
drawText(ctx, `${amount1}`, 865,819,27,'THSarabunNewBold', '#535353', 'right', 20, 2, 0, 0, 800, 0);

drawText(ctx, `${notes}`, 105,1149.2,18.3,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);

drawText(ctx, `เรียน ${accountname1}<br>-`, 96.5,169.3,18,'THSarabunNewBold', '#535353', 'left', 20, 2, 0, 0, 800, 0);
drawText(ctx, `ธนาคารได้โอนเงินจาก ${accountname2} ให้กับท่านตามรายละเอียดดังต่อไปนี้<br>We have transferred money from ${accountname2} to the following accounts:`, 
    24.4,586,20.5,'THSarabunNewBold', '#535353', 'left', 22.5, 2, 0, 0, 800, 0);



    };
}


function drawText(ctx, text, x, y, fontSize, fontFamily, color, align, lineHeight, maxLines, shadowColor, shadowBlur, maxWidth, letterSpacing) {
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = shadowBlur;

    // แยกข้อความตาม <br>
    const paragraphs = text.split('<br>');
    let currentY = y;

    paragraphs.forEach(paragraph => {
        // ใช้ Intl.Segmenter เพื่อแบ่งคำภาษาไทย
        const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
        const words = [...segmenter.segment(paragraph)].map(segment => segment.segment);

        let lines = [];
        let currentLine = '';

        words.forEach((word) => {
            const testLine = currentLine + word;
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width + (testLine.length - 1) * letterSpacing;

            if (testWidth > maxWidth && currentLine !== '') {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });
        if (currentLine) {
            lines.push(currentLine);
        }

        lines.forEach((line, index) => {
            let currentX = x;

            if (align === 'center') {
                currentX = x - (ctx.measureText(line).width / 2) - ((line.length - 1) * letterSpacing) / 2;
            } else if (align === 'right') {
                currentX = x - ctx.measureText(line).width - ((line.length - 1) * letterSpacing);
            }

            drawTextLine(ctx, line, currentX, currentY, letterSpacing);
            currentY += lineHeight;
            if (maxLines && index >= maxLines - 1) {
                return;
            }
        });

        // เพิ่มระยะห่างหลังจากขึ้นบรรทัดใหม่ด้วย <br>
        currentY + lineHeight;
    });
}


function drawTextLine(ctx, text, x, y, letterSpacing) {
    if (!letterSpacing) {
        ctx.fillText(text, x, y);
        return;
    }

    const characters = text.split('');
    let currentPosition = x;

    characters.forEach((char, index) => {
        ctx.fillText(char, currentPosition, y);
        const charWidth = ctx.measureText(char).width;
        currentPosition += charWidth + letterSpacing;
    });
}


function downloadImage() {
    const canvas = document.getElementById('canvas');
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'canvas_image.png';
    link.click();
}

document.getElementById('generate').addEventListener('click', updateDisplay);

function drawImage(ctx, imageUrl, x, y, width, height) {
    const image = new Image();
    image.src = imageUrl;
    image.onload = function() {
        ctx.drawImage(image, x, y, width, height);
    };
}

