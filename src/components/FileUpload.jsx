import React, { useState } from 'react';
import { Box, Button, Typography, Input } from '@mui/material';

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    setFile(uploadedFile);
    setPreview(URL.createObjectURL(uploadedFile));
  };

  const handleUpload = () => {
    if (file) {
      console.log('File uploaded:', file);
      alert('File uploaded successfully!');
    } else {
      alert('Please select a file first.');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Upload Lab Report
      </Typography>
      <Input type="file" onChange={handleFileChange} />
      {preview && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Preview:</Typography>
          <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px' }} />
        </Box>
      )}
      <Button
        variant="contained"
        color="primary"
        onClick={handleUpload}
        sx={{ mt: 2 }}
      >
        Upload
      </Button>
    </Box>
  );
};

export default FileUpload;