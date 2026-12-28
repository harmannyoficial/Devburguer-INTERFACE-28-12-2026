import { ListPlusIcon, ListIcon, ReceiptIcon } from '@phosphor-icons/react';

export const navLink = [
  {
    id: 1,
    label: 'Pedidos',
    path: '/admin/pedidos',
    icon: <ReceiptIcon />,
  },
  {
    id: 2,
    label: 'Produtos',
    path: '/admin/produtos',
    icon: <ListIcon />,
  },
  {
    id: 3,
    label: 'Adicionar Produtos',
    path: '/admin/novo-produto',
    icon: <ListPlusIcon />,
  },
];
