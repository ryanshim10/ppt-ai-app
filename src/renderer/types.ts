export interface Settings {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface Content {
  id: string;
  title: string;
  text: string;
  topic: string;
  summary?: string;
}

export interface Slide {
  id: string;
  title: string;
  content: string[];
  layout: string;
}

export interface LLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface GeneratePPTParams {
  title: string;
  slides: SlideContent[];
  templateBase64?: string;
}

export interface SlideContent {
  title: string;
  content: string[];
  layout?: string;
}
