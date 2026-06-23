"use client";

import { useState, useEffect, useCallback } from "react";
import { ImageIcon, Coins, Plus, Send, Loader2, Download, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface HistoryItem {
  id: string;
  user_id: string;
  prompt: string;
  image_urls: string[];
  model: string;
  created_at: string;
}

export default function ProtectedPage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [credits, setCredits] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  // 加载点数和历史记录
  const fetchData = useCallback(async () => {
    try {
      const [creditsRes, historyRes] = await Promise.all([
        fetch("/api/credits"),
        fetch("/api/history"),
      ]);

      if (creditsRes.ok) {
        const creditsData = await creditsRes.json();
        setCredits(creditsData.credits);
      }

      if (historyRes.ok) {
        const historyData = await historyRes.json();
        setHistory(historyData.history || []);
      }
    } catch (err) {
      console.error("加载数据失败:", err);
    } finally {
      setIsLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("请输入提示词");
      return;
    }
    if (isGenerating) return;
    if (credits !== null && credits <= 0) {
      setError("点数不足，请充值");
      return;
    }

    setError("");
    setIsGenerating(true);

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "生成失败，请稍后重试");
        // 点数可能已变化，刷新数据
        fetchData();
        return;
      }

      setImages(data.images || []);
      // 生成成功，刷新点数和历史
      fetchData();
    } catch {
      setError("网络请求失败，请检查网络连接");
      fetchData();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 lg:py-12">
      {/* Prompt Input Area */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight mb-6">AI 图片生成</h1>
        {/* Input Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Input
              placeholder="请输入你的提示词，描述你想要生成的图片..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              className="h-12 pr-4 text-base"
              disabled={isGenerating}
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 flex-shrink-0">
              <Coins className="w-4 h-4" />
              <span className="text-sm font-semibold whitespace-nowrap">
                {credits !== null ? `${credits} 点` : "..."}
              </span>
            </div>
            <Button variant="outline" size="default" className="h-10 gap-1.5 flex-shrink-0">
              <Plus className="w-4 h-4" />
              充值
            </Button>
          </div>
        </div>
        {/* Error Message */}
        {error && (
          <p className="text-sm text-red-500 mt-3">{error}</p>
        )}
        {/* Generate Button */}
        <div className="mt-4">
          <Button
            size="lg"
            className="gap-2 w-full h-12"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                生成中...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                生成
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Latest Generation Result */}
      {(isGenerating || images.length > 0) && (
        <div className="mb-10">
          <h2 className="text-lg font-semibold mb-4">生成结果</h2>
          {isGenerating ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {images.map((url, i) => (
                <ImageCard
                  key={i}
                  url={url}
                  index={i}
                  onPreview={() => {
                    setPreviewIndex(i);
                    setPreviewOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* History Gallery */}
      <div>
        <h2 className="text-lg font-semibold mb-4">历史记录</h2>
        {isLoadingHistory ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : history.length > 0 ? (
          <div className="space-y-8">
            {history.map((item) => (
              <div key={item.id}>
                <div className="flex items-center gap-2 mb-3">
                  <p className="text-sm text-muted-foreground truncate max-w-lg">
                    {item.prompt}
                  </p>
                  <span className="text-xs text-muted-foreground/60 flex-shrink-0">
                    {new Date(item.created_at).toLocaleString("zh-CN")}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {item.image_urls.map((url, i) => (
                    <ImageCard
                      key={i}
                      url={url}
                      index={i}
                      onPreview={() => {
                        setImages(item.image_urls);
                        setPreviewIndex(i);
                        setPreviewOpen(true);
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-sm mx-auto">
            <PlaceholderCard />
          </div>
        )}
      </div>

      {/* Image Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 gap-0 border-0 bg-black/95">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 z-10 text-white/70 hover:text-white hover:bg-white/10 rounded-full"
              onClick={() => setPreviewOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Image counter */}
            <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-black/50 text-white text-sm">
              {previewIndex + 1} / {images.length}
            </div>

            {/* Previous button */}
            {images.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12"
                onClick={() =>
                  setPreviewIndex((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1
                  )
                }
              >
                <ChevronLeft className="w-7 h-7" />
              </Button>
            )}

            {/* Image */}
            <img
              src={images[previewIndex]}
              alt={`预览图片 ${previewIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain select-none"
            />

            {/* Next button */}
            {images.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12"
                onClick={() =>
                  setPreviewIndex((prev) =>
                    prev === images.length - 1 ? 0 : prev + 1
                  )
                }
              >
                <ChevronRight className="w-7 h-7" />
              </Button>
            )}

            {/* Download button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute bottom-3 right-3 z-10 text-white/70 hover:text-white hover:bg-white/10 rounded-full"
              onClick={() => {
                const url = images[previewIndex];
                fetch(url)
                  .then((r) => r.blob())
                  .then((blob) => {
                    const blobUrl = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = blobUrl;
                    a.download = `generated-image-${previewIndex + 1}.png`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(blobUrl);
                  })
                  .catch(() => window.open(url, "_blank"));
              }}
            >
              <Download className="w-5 h-5" />
            </Button>

            {/* Thumbnail navigation */}
            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => setPreviewIndex(i)}
                    className={`w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                      i === previewIndex
                        ? "border-white scale-110"
                        : "border-white/30 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={url}
                      alt={`缩略图 ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PlaceholderCard() {
  return (
    <Card className="border-dashed border-muted-foreground/30 hover:border-muted-foreground/50 transition-colors">
      <CardContent className="p-6 flex flex-col items-center justify-center min-h-[240px] text-center">
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
          <ImageIcon className="w-7 h-7 text-muted-foreground/50" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">
          暂无作品
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          输入提示词，生成你的第一张图片
        </p>
      </CardContent>
    </Card>
  );
}

function SkeletonCard() {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-square bg-muted animate-pulse flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-muted-foreground/30 animate-spin" />
        </div>
      </CardContent>
    </Card>
  );
}

function ImageCard({ url, index, onPreview }: { url: string; index: number; onPreview: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="overflow-hidden relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onPreview}
    >
      <CardContent className="p-0">
        <img
          src={url}
          alt={`生成图片 ${index + 1}`}
          className="w-full aspect-square object-cover"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity" />
        )}
      </CardContent>
    </Card>
  );
}
