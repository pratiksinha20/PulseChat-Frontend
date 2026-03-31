import React from "react";
import { X, FileText, Film, Music, Archive, File } from "lucide-react";

const FilePreview = ({ file, onRemove }) => {
    if (!file) return null;

    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    const isAudio = file.type.startsWith("audio/");
    const isPdf = file.type === "application/pdf";

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / 1048576).toFixed(1) + " MB";
    };

    const getIcon = () => {
        if (isVideo) return <Film className="w-8 h-8 text-purple-400" />;
        if (isAudio) return <Music className="w-8 h-8 text-pink-400" />;
        if (isPdf) return <FileText className="w-8 h-8 text-red-400" />;
        if (file.type.includes("zip") || file.type.includes("rar") || file.type.includes("7z"))
            return <Archive className="w-8 h-8 text-yellow-400" />;
        return <File className="w-8 h-8 text-blue-400" />;
    };

    return (
        <div className="file-preview-container">
            <div className="file-preview-card">
                {isImage ? (
                    <div className="file-preview-image-wrapper">
                        <img
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            className="file-preview-image"
                        />
                    </div>
                ) : (
                    <div className="file-preview-icon-wrapper">
                        {getIcon()}
                    </div>
                )}
                <div className="file-preview-info">
                    <span className="file-preview-name">{file.name}</span>
                    <span className="file-preview-size">{formatSize(file.size)}</span>
                </div>
                <button onClick={onRemove} className="file-preview-remove" title="Remove file">
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default FilePreview;
