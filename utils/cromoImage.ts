// Dibuja el cromo del visitante como imagen para compartir. Todo pasa en su
// navegador: el nombre no se envía a ninguna parte.
const W = 1080;
const H = 1350;
const BIB = 'M13 2H22L30 22 38 2H47C47 14 50 20 58 24V66C58 68 57 69 55 69H5C3 69 2 68 2 66V24C10 20 13 14 13 2Z';
const TINTA = '#0D2C3B';
const TITLE = '"Archivo Expanded"';

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export async function cromoImage(name: string): Promise<Blob> {
  const [logo] = await Promise.all([
    loadImage('/marca/logo.svg'),
    document.fonts.load(`800 80px ${TITLE}`),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;

  c.fillStyle = '#BFE4EC';
  c.fillRect(0, 0, W, H);

  // El espacio que estaba libre
  c.save();
  c.translate(W / 2, 640);
  c.strokeStyle = '#C62A14';
  c.lineWidth = 8;
  c.setLineDash([30, 20]);
  c.strokeRect(-300, -393, 600, 786);

  // El cromo, recién pegado
  c.rotate((-5 * Math.PI) / 180);
  c.shadowColor = 'rgb(13 44 59 / 0.3)';
  c.shadowBlur = 40;
  c.shadowOffsetY = 14;
  c.fillStyle = '#F7FBFC';
  c.beginPath();
  c.roundRect(-300, -393, 600, 786, 14);
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = '#BFE4EC';
  c.fillRect(-267, -360, 534, 627);

  c.save();
  c.translate(-180, -262);
  c.scale(6, 6);
  c.fillStyle = TINTA;
  c.fill(new Path2D(BIB));
  c.restore();
  c.textAlign = 'center';
  c.fillStyle = '#FFFFFF';
  c.font = `800 150px ${TITLE}`;
  c.fillText([...name][0]!.toLocaleUpperCase('es'), 0, 62);

  c.textAlign = 'left';
  c.fillStyle = TINTA;
  let size = 74;
  do c.font = `800 ${size--}px ${TITLE}`;
  while (c.measureText(name).width > 534 && size > 30);
  c.fillText(name, -267, 354);
  c.restore();

  c.fillStyle = TINTA;
  c.textAlign = 'left';
  c.font = `800 76px ${TITLE}`;
  c.fillText('Faltaba yo.', 76, 1262);
  c.drawImage(logo, W - 76 - 230, 1172, 230, 110);

  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('Sin imagen'))), 'image/png'),
  );
}
