import React from 'react';
import { roomColor } from '../../utils/helpers';

export default function RoomTypeTag({ room }) {
  return (
    <span className={`badge border text-[11px] ${roomColor(room)}`}>
      {room}
    </span>
  );
}
