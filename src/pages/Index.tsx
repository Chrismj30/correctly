import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI("AIzaSyAUSXC0X1XXcGVz1_Q5Bgvqm-o7st_omkY");

const Index = () => {
  const [inputText, setInputText] = useState("");
  const [correctedText, setCorrectedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCorrectGrammar = async () => {
    if (!inputText.trim()) {
      toast({
        title: "Empty input",
        description: "Please enter some text to correct.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Use Gemini API directly with the latest model
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const prompt = `You are a grammar correction assistant. Correct the following text for grammar, spelling, and punctuation errors. 
Return ONLY the corrected text without any explanations or additional comments.

Text to correct: ${inputText}

Corrected text:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const corrected = response.text().trim();
      
      setCorrectedText(corrected);
      
      toast({
        title: "Grammar corrected!",
        description: "Your text has been successfully corrected.",
      });
    } catch (error) {
      console.error("Grammar correction error:", error);
      
      // Check if it's a rate limit error
      const errorMessage = error instanceof Error ? error.message : String(error);
      if (errorMessage.includes("429") || errorMessage.includes("Quota exceeded")) {
        toast({
          title: "Rate Limit Reached",
          description: "API quota exceeded. Please wait a moment and try again, or generate a new API key from Google AI Studio.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to correct grammar. Please check your API key or try again later.",
          variant: "destructive",
        });
      }
    }
    
    setIsLoading(false);
  };

  const handleClear = () => {
    setInputText("");
    setCorrectedText("");
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">
            Grammar Correction Tool
          </h1>
          <p className="text-lg text-muted-foreground">
            Perfect your writing with AI-powered grammar corrections
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Input Section */}
          <Card className="p-6 shadow-[var(--shadow-medium)] border-border">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <FileText className="w-4 h-4 text-primary" />
                Enter Your Text
              </div>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste your text here..."
                className="min-h-[200px] resize-none text-base border-input focus:ring-primary focus:border-primary"
              />
              <div className="flex gap-3">
                <Button
                  onClick={handleCorrectGrammar}
                  disabled={isLoading || !inputText.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-200 hover:shadow-[var(--shadow-medium)]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Correct Grammar
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleClear}
                  variant="outline"
                  disabled={!inputText && !correctedText}
                  className="border-border hover:bg-secondary hover:text-secondary-foreground"
                >
                  Clear
                </Button>
              </div>
            </div>
          </Card>

          {/* Results Section */}
          {(inputText || correctedText) && (
            <div className="grid md:grid-cols-2 gap-6 animate-in fade-in duration-500">
              {/* Original Text */}
              <Card className="p-6 shadow-[var(--shadow-soft)] border-border bg-muted/30">
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
                  Original Text
                </h3>
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                    {inputText || "Your original text will appear here..."}
                  </p>
                </div>
              </Card>

              {/* Corrected Text */}
              <Card className="p-6 shadow-[var(--shadow-medium)] border-primary/20 bg-secondary">
                <h3 className="text-sm font-semibold text-secondary-foreground mb-3 uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Corrected Text
                </h3>
                <div className="prose prose-sm max-w-none">
                  {isLoading ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Analyzing and correcting...</span>
                    </div>
                  ) : (
                    <p className="text-secondary-foreground whitespace-pre-wrap leading-relaxed">
                      {correctedText || "Your corrected text will appear here..."}
                    </p>
                  )}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
