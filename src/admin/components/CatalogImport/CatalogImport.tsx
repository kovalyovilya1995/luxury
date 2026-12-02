import { useRef, useState, type FormEvent } from 'react';
import axios from 'axios';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import TableViewOutlinedIcon from '@mui/icons-material/TableViewOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { toast } from 'react-toastify';

import { SIDEBAR_WIDTH } from '../../constants';

export const CatalogImport = () => {
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || isUploading) return;

    if (!/\.xlsx$/i.test(file.name)) {
      toast.error('Произошла ошибка, попробуйте позже');
      return;
    }

    const form = event.currentTarget;
    const data = new FormData();
    data.append('file', file);

    setIsUploading(true);
    try {
      const { data: uploadedCount } = await axios.put<unknown>('/catalog', data);
      form.reset();
      setFile(null);
      toast.success(
        typeof uploadedCount === 'number' &&
          Number.isSafeInteger(uploadedCount) &&
          uploadedCount >= 0
          ? `Загружено товаров: ${uploadedCount}`
          : 'Каталог загружен'
      );
    } catch {
      toast.error('Произошла ошибка, попробуйте позже');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        minWidth: 0,
        p: { xs: 2, sm: 3 },
        width: { sm: `calc(100% - ${SIDEBAR_WIDTH}px)` },
      }}
    >
      <Toolbar />
      <Paper
        component="form"
        variant="outlined"
        aria-labelledby="catalog-import-title"
        onSubmit={handleSubmit}
        sx={{ maxWidth: 600, p: { xs: 2, sm: 3 }, borderRadius: 2 }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              width: 48,
              height: 48,
              borderRadius: 2,
              color: 'primary.main',
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
            }}
          >
            <TableViewOutlinedIcon />
          </Box>
          <Box>
            <Typography id="catalog-import-title" component="h1" variant="h6">
              Импорт товаров
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Выберите файл каталога в формате Excel (.xlsx).
            </Typography>
          </Box>
        </Stack>

        <input
          ref={fileInput}
          type="file"
          accept=".xlsx"
          hidden
          disabled={isUploading}
          onChange={(event) => {
            setFile(event.target.files?.[0] ?? null);
          }}
        />

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 1.5,
            mt: 3,
            p: 1.5,
            bgcolor: 'action.hover',
            border: 1,
            borderColor: 'divider',
            borderRadius: 1,
          }}
        >
          <Typography
            id="catalog-file-name"
            role="status"
            variant="body2"
            color={file ? 'text.primary' : 'text.secondary'}
            sx={{ flex: '1 1 145px', minWidth: 0, overflowWrap: 'anywhere' }}
          >
            {file?.name ?? 'Файл не выбран'}
          </Typography>
          <Button
            type="button"
            variant="outlined"
            startIcon={<FolderOpenOutlinedIcon />}
            aria-describedby="catalog-file-name"
            disabled={isUploading}
            onClick={() => fileInput.current?.click()}
            sx={{ textTransform: 'none' }}
          >
            {file ? 'Заменить файл' : 'Выбрать файл'}
          </Button>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" justifyContent="flex-end">
          <Button
            type="submit"
            variant="contained"
            disableElevation
            disabled={!file || isUploading}
            startIcon={
              isUploading ? (
                <CircularProgress size={16} color="inherit" />
              ) : undefined
            }
            sx={{ width: { xs: '100%', sm: 'auto' }, textTransform: 'none' }}
          >
            {isUploading ? 'Загрузка…' : 'Загрузить'}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
