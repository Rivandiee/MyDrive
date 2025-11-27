// src/router/AppRouter.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import FolderList from '../pages/Folders/FolderList';
import FolderCreate from '../pages/Folders/FolderCreate';
import FolderEdit from '../pages/Folders/FolderEdit';
import FolderDetail from '../pages/Folders/FolderDetail';
import NotFound from '../pages/NotFound';
import LoginPage from '../pages/Auth/LoginPage';
import FileList from '../pages/Files/FileList';
import FileUpload from '../pages/Files/FileUpload';
import FileEdit from '../pages/Files/FileEdit';
import FileDetail from '../pages/Files/FileDetail';
import MyFiles from '../pages/Folders/MyFiles';
import SharedWithMe from '../pages/Folders/SharedWithMe';
import Recent from '../pages/Folders/Recent';

import React from "react";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={<DashboardPage />} />
        <Route path="/folders" element={<FolderList />} />
        <Route path="/folders/create" element={<FolderCreate />} />
        <Route path="/folders/:id/edit" element={<FolderEdit />} />
        <Route path="/folders/:id" element={<FolderDetail />} />
        <Route path="/files" element={<FileList />} />
        <Route path="/files/upload" element={<FileUpload />} />
        <Route path="/files/:id/edit" element={<FileEdit />} />
        <Route path="/files/:id" element={<FileDetail />} />
        <Route path="/folders/my-files" element={<MyFiles />} />
        <Route path="/folders/shared" element={<SharedWithMe />} />
        <Route path="/folders/recent" element={<Recent />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
