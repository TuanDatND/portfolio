export const getGmailComposeUrl = (email: string, subject = "Portfolio Contact") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
