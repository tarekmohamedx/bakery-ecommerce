const nodemailer = require('nodemailer');

const sendMail = async(reciverEmail, subject, message)=>{        
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: reciverEmail,
        subject: subject,
         html: message
    }

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.log("Error:", error);
        } else {
          console.log("Email sent:", info.response);
        }
      });
    
}


const pendingOrderSubject = async()=>{
    
}





module.exports =  {
    sendMail,

}