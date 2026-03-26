import PptxGenJS from 'pptxgenjs';

export interface SlideContent {
  title: string;
  content: string[];
  layout?: string;
}

export interface GeneratePPTParams {
  title: string;
  slides: SlideContent[];
  templateBase64?: string;
}

export async function generatePPT(params: GeneratePPTParams): Promise<Buffer> {
  const pres = new PptxGenJS();
  
  // Set presentation properties
  pres.author = 'PPT-AI-App';
  pres.title = params.title;
  pres.subject = 'AI Generated Presentation';
  
  // Process slides
  for (const slideData of params.slides) {
    const slide = pres.addSlide();
    
    // Set title
    slide.addText(slideData.title, {
      x: 0.5,
      y: 0.5,
      w: '90%',
      h: 0.8,
      fontSize: 32,
      bold: true,
      color: '363636'
    });
    
    // Set content
    const contentText = slideData.content.join('\n');
    slide.addText(contentText, {
      x: 0.5,
      y: 1.5,
      w: '90%',
      h: '70%',
      fontSize: 18,
      color: '363636',
      lineSpacing: 30
    });
  }
  
  // Type assertion to handle the return type
  const result = await pres.write() as unknown as string;
  return Buffer.from(result, 'base64');
}
