//video section
import React, { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Download as DownloadIcon, Upload as UploadIcon } from "lucide-react";
import axios from "axios";

export function VideoSection() {
  const [videos, setVideos] = useState<any[]>([]);
  const [recentWatched, setRecentWatched] = useState<any[]>([]);
  const [downloaded, setDownloaded] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("all");

  const subjects = ["Mathematics", "Science", "English", "History", "Geography", "Personal"];

  // Fetch videos from backend
  useEffect(() => {
    axios.get("http://localhost:5000/videos").then(res => setVideos(res.data));
  }, []);

  // Upload video handler
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("video", file);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setVideos(prev => [res.data, ...prev]); // Show immediately
    } catch (err) {
      console.error(err);
    }
    setUploading(false);
  };

  // Watch handler: adds to recently watched
  const handleWatch = (video: any) => {
    setRecentWatched(prev =>
      prev.find(v => v.url === video.url) ? prev : [video, ...prev].slice(0, 10)
    );
  };

  // Download handler: downloads video and adds to downloaded
  const handleDownload = (video: any) => {
    setDownloaded(prev =>
      prev.find(v => v.url === video.url) ? prev : [video, ...prev]
    );
    const link = document.createElement("a");
    link.href = video.url;
    link.download = video.title || video.filename;
    link.click();
  };

  const filteredVideos = videos.filter(video =>
    selectedSubject === "all" || video.subject === selectedSubject
  );

  const renderVideoCards = (list: any[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((video: any, idx: number) => (
        <Card key={idx} className="overflow-hidden">
          <video
            src={video.url}
            controls
            className="w-full h-48 object-cover"
            onPlay={() => handleWatch(video)}
          />
          <CardHeader className="pb-2">
            <CardTitle>{video.title || video.filename}</CardTitle>
            <CardDescription>{video.description || "No description"}</CardDescription>
            <div className="flex justify-between items-center mt-2">
              <Badge>{video.subject || "General"}</Badge>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleWatch(video)}>Watch</Button>
                <Button size="sm" variant="outline" onClick={() => handleDownload(video)}>
                  <DownloadIcon className="w-4 h-4 mr-1" /> Download
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Upload button */}
      <label className="flex items-center gap-2 cursor-pointer bg-green-600 text-white px-4 py-2 rounded w-fit">
        <UploadIcon className="w-4 h-4" />
        {uploading ? "Uploading..." : "Upload Video"}
        <input type="file" accept="video/*" onChange={handleUpload} className="hidden" />
      </label>

      {/* Tabs */}
      <Tabs defaultValue="featured" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2">
          <TabsTrigger value="featured">Featured Videos</TabsTrigger>
          <TabsTrigger value="recent">Recently Watched</TabsTrigger>
          <TabsTrigger value="downloaded">Downloaded</TabsTrigger>
        </TabsList>

        <TabsContent value="featured">
          {renderVideoCards(filteredVideos)}
        </TabsContent>

        <TabsContent value="recent">
          {recentWatched.length === 0 ? (
            <p className="text-gray-500">No videos watched yet.</p>
          ) : renderVideoCards(recentWatched)}
        </TabsContent>

        <TabsContent value="downloaded">
          {downloaded.length === 0 ? (
            <p className="text-gray-500">No videos downloaded yet.</p>
          ) : renderVideoCards(downloaded)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
