const BoardCell = ({ cell }) => {
  const getBorderClasses = () => {
    if (cell.className.includes('ghost')) {
      return 'border-2 border-white/20 bg-transparent';
    }
    if (cell.className.includes('tetromino')) {
      return 'border-t-[3px] border-l-[3px] border-t-white/10 border-l-white/10 border-b-[3px] border-r-[3px] border-b-black/10 border-r-black/10';
    }
    return '';
  };

  const getColorClass = () => {
    if (cell.className.includes('__i')) return 'bg-[rgba(80,227,230,1)]';
    if (cell.className.includes('__j')) return 'bg-[rgba(36,95,223,1)]';
    if (cell.className.includes('__l')) return 'bg-[rgba(223,173,36,1)]';
    if (cell.className.includes('__o')) return 'bg-[rgba(223,217,36,1)]';
    if (cell.className.includes('__s')) return 'bg-[rgba(48,211,56,1)]';
    if (cell.className.includes('__t')) return 'bg-[rgba(132,61,198,1)]';
    if (cell.className.includes('__z')) return 'bg-[rgba(240,80,195,1)]';
    return '';
  };

  const isTetromino = cell.className.includes('tetromino');
  const isGhost = cell.className.includes('ghost');

  return (
    <div className={`w-full h-full rounded-[6px] relative ${getBorderClasses()} ${getColorClass()}`}>
      {isTetromino && !isGhost && (
        <div className="absolute z-10 w-1.5 h-1.5 -left-0.5 -top-0.5 bg-white/40 rounded-[4px]"></div>
      )}
    </div>
  );
};

export default BoardCell;