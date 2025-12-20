# Resume Builder

A modern, clean, and ATS-friendly resume builder web application built with vanilla HTML, CSS, and JavaScript. Create professional resumes with a live preview and download them as PDFs—all without any backend, database, or authentication.

## Features

### Core Functionality
- **Live Preview**: Real-time resume preview that updates as you type
- **PDF Export**: Download your resume as a PDF with a single click
- **Dynamic Sections**: Add multiple experience entries and projects
- **ATS-Friendly**: Clean, professional layout optimized for Applicant Tracking Systems

### Resume Sections
- **Personal Information**: Name, email, phone number
- **Professional Links**: LinkedIn, GitHub, and Portfolio website URLs
- **Education**: Degree, institution, and year
- **Skills**: Comma-separated skill list
- **Experience**: Multiple entries with role, company, duration, and description
- **Projects**: Multiple project entries with title and description
- **Achievements & Certifications**: Optional section for awards and certifications

## File Structure

```
resume-builder/
├── index.html          # Main HTML structure with form and preview
├── style.css           # Professional styling (no frameworks)
├── script.js           # Form handling, live preview, and PDF generation
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup for form and preview structure
- **CSS3**: Modern styling with system fonts, clean typography, and responsive design
- **Vanilla JavaScript**: No frameworks—pure JavaScript for all functionality
- **html2pdf.js**: Client-side PDF generation library (loaded via CDN)

## Design Philosophy

This application was designed with the following principles:

- **Human-Designed**: Clean, thoughtful UI that doesn't look AI-generated or tutorial-like
- **Professional Aesthetics**: Minimal design with generous whitespace and clean typography
- **ATS-Optimized**: Black/gray text on white background, clear section hierarchy, no decorative elements
- **System Fonts**: Uses native system font stack for optimal performance and appearance
- **Responsive**: Desktop-first design that works well on mobile devices

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No server or installation required

2. **Fill in Your Information**
   - Start with personal information (name, email, phone)
   - Add your professional links (LinkedIn, GitHub, Portfolio)
   - Enter your education details
   - List your skills (comma-separated)
   - Add work experience entries using the "+ Add Experience" button
   - Add project entries using the "+ Add Project" button
   - Optionally add achievements and certifications

3. **Preview Your Resume**
   - The right side shows a live preview that updates as you type
   - The preview reflects exactly how your resume will look

4. **Download PDF**
   - Click the "Download Resume (PDF)" button
   - The PDF will be generated with the filename: `[YourName]_Resume.pdf`
   - The PDF matches the preview exactly

## Technical Details

### Form Handling
- All form inputs have event listeners for real-time updates
- Dynamic items (experience, projects) automatically get listeners when added
- Contact information is intelligently formatted with separators

### Live Preview Updates
- Preview updates instantly as you type in any field
- Empty sections show placeholder text
- Contact links are clickable in the preview (but appear as plain text in PDF)

### PDF Generation
- Uses html2pdf.js library for client-side PDF generation
- PDF is formatted as a standard letter-size document (8.5" x 11")
- High-quality output with proper scaling and rendering
- Links are converted to text in the PDF for ATS compatibility

### Responsive Design
- Desktop-first layout with two-column grid (form + preview)
- On smaller screens, layout switches to single column
- Mobile-friendly form inputs and buttons
- Contact information stacks vertically on mobile

## Browser Compatibility

Works best in modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

**Note**: PDF generation requires an internet connection as html2pdf.js is loaded from a CDN.

## Customization

The application is built with vanilla technologies, making it easy to customize:

- **Styling**: Modify `style.css` to change colors, fonts, spacing, etc.
- **Form Fields**: Add new fields in `index.html` and update `script.js` accordingly
- **Resume Layout**: Adjust the preview template in `index.html` and corresponding CSS
- **PDF Settings**: Modify PDF options in the `downloadPDF()` function in `script.js`

## Limitations

- No data persistence: All data is stored in browser memory only (refreshing clears the form)
- No backend: Everything runs client-side
- PDF generation requires internet connection (for CDN library)
- Single resume template (though easily customizable)

## Future Enhancements

Potential features that could be added:
- Multiple resume templates
- Local storage to save resume data
- Print optimization
- Export to other formats (DOCX, TXT)
- Drag-and-drop section reordering

## License

This project is open source and available for personal and commercial use.

## Credits

Built as a portfolio project demonstrating modern frontend development practices with vanilla web technologies.

