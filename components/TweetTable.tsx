// components/TweetTable.tsx
import React from 'react';
import { Avatar, Space, Table, Typography } from 'antd';
import type { TableProps } from 'antd';
import dayjs from 'dayjs';
import { parseHtml } from '@/components/textParser';

const { Text, Link } = Typography;

interface TweetTableProps {
  tweets: any[];
  loading: boolean;
  pagination?: {
    current?: number;
    pageSize?: number;
    total?: number;
    onChange?: (page: number, pageSize?: number) => void;
  };
}

const TweetTable: React.FC<TweetTableProps> = ({ tweets, loading, pagination }) => {
  const columns: TableProps<any>['columns'] = [
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      render: (author) => {
        if (!author) return null;
        const userUrl = `https://x.com/${author.username}`;
        return (
          <Link href={userUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
            <Space>
              <Avatar src={author.avatar} />
              <div>
                <Text strong>{author.name}</Text><br />
                <Text type="secondary">@{author.username}</Text>
              </div>
            </Space>
          </Link>
        );
      },
    },
    {
      title: '内容',
      dataIndex: ['content', 'text'],
      key: 'text',
      ellipsis: true,
      render: (text) => parseHtml(text ?? ''),
    },
    {
      title: '发布时间',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (ts, record) => {
        const author = record.author;
        if (!author) return dayjs(ts).format('YYYY-MM-DD HH:mm');
        const tweetUrl = `https://x.com/${author.username}/status/${record.id}`;
        return (
          <Link href={tweetUrl} target="_blank" rel="noopener noreferrer">
            {dayjs(ts).format('YYYY-MM-DD HH:mm')}
          </Link>
        );
      },
      sorter: (a, b) => a.timestamp - b.timestamp,
      defaultSortOrder: 'descend',
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={tweets}
      loading={loading}
      rowKey="id"
      pagination={pagination ? {
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        onChange: pagination.onChange,
      } : false}
      size="small"
      styles={{
        body: { cell: { padding: '8px 12px' } },
        header: { cell: { padding: '8px 12px' } }
      }}
    />
  );
};

export default TweetTable;
