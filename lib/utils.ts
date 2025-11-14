import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || 'http://localhost:3000';

export interface GeneratedVariation {
  id: string;
  content: string;
  platform: string;
  isEdited: boolean;
}

export function parseLLMResponse(responseString: string, platform: string): GeneratedVariation[] {
  try {
    // First, try to extract and parse the JSON array normally
    const jsonMatch = responseString.match(/\[[\s\S]*\]/);
    
    if (!jsonMatch) {
      throw new Error('No JSON array found in response');
    }
    
    let jsonString = jsonMatch[0];
    
    // Fix common JSON issues before parsing
    jsonString = jsonString
      // Escape backticks in code blocks
      .replace(/`/g, '\\`')
      // Escape apostrophes and single quotes
      .replace(/'/g, "\\'")
      // Escape unescaped quotes within strings
      .replace(/(?<!\\)"(?=\s*:)/g, '\\"')
      // Remove any trailing commas that might break parsing
      .replace(/,(\s*[}\]])/g, '$1');
    
    try {
      const parsedArray = JSON.parse(jsonString) as unknown;
      
      if (!Array.isArray(parsedArray) || !parsedArray.every(item => typeof item === 'string')) {
        throw new Error('Parsed result is not an array of strings');
      }
      
      // Transform each string element into GeneratedVariation object
      const variations: GeneratedVariation[] = parsedArray.map((content, index) => ({
        id: `variation-${Date.now()}-${index}`,
        content: content,
        platform,
        isEdited: false
      }));
      
      return variations;
    } catch (parseError) {
      // If normal parsing fails, try a more aggressive cleanup
      console.warn('Initial parse failed, attempting cleanup...');
      return parseWithCleanup(responseString, platform);
    }
    
  } catch (error) {
    console.error('Error parsing LLM response:', error);
    return [];
  }
}

function parseWithCleanup(responseString: string, platform: string): GeneratedVariation[] {
  try {
    // Extract the array content more aggressively
    const arrayMatch = responseString.match(/\[\s*"([\s\S]*?)"\s*\]/);
    if (!arrayMatch) {
      throw new Error('Could not extract array content');
    }
    
    // Split by the pattern that separates array elements
    const elements = responseString.split(/","/);
    
    // Clean up each element and build the array manually
    const cleanedElements: string[] = [];
    
    for (let i = 0; i < elements.length; i++) {
      let element = elements[i];
      
      // Remove leading [ and quotes from first element
      if (i === 0) {
        element = element.replace(/^\s*\[\s*"/, '');
      }
      
      // Remove trailing ] and quotes from last element
      if (i === elements.length - 1) {
        element = element.replace(/"\s*\]\s*$/, '');
      }
      
      // Clean up the content
      element = element
        .replace(/\\"/g, '"')  // Unescape quotes
        .replace(/\\n/g, '\n') // Convert \n to actual newlines
        .replace(/\\t/g, '\t') // Convert \t to actual tabs
        .trim();
      
      cleanedElements.push(element);
    }
    
    // Transform to GeneratedVariation objects
    const variations: GeneratedVariation[] = cleanedElements.map((content, index) => ({
      id: `variation-${Date.now()}-${index}`,
      content: content,
      platform,
      isEdited: false
    }));
    
    return variations;
  } catch (error) {
    console.error('Cleanup parsing also failed:', error);
    return [];
  }
}

// Alternative: Simple regex-based extraction as fallback
export function parseLLMResponseSimple(responseString: string, platform: string): GeneratedVariation[] {
  try {
    // Extract all string content between quotes using regex
    const stringMatches = responseString.match(/"([^"\\]*(\\.[^"\\]*)*)"/g);
    
    if (!stringMatches || stringMatches.length === 0) {
      throw new Error('No string content found');
    }
    
    // Parse each matched string and filter out empty ones
    const contents = stringMatches
      .map(match => {
        try {
          // Remove surrounding quotes and parse as JSON string to handle escapes
          return JSON.parse(match);
        } catch {
          // If JSON parsing fails, use simple cleanup
          return match.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
        }
      })
      .filter(content => content.length > 10); // Filter out very short strings
    
    const variations: GeneratedVariation[] = contents.map((content, index) => ({
      id: `variation-${Date.now()}-${index}`,
      content: content,
      platform, 
      isEdited: false
    }));
    
    return variations;
  } catch (error) {
    console.error('Simple parsing failed:', error);
    return [];
  }
}