import React from 'react';
import { View } from 'react-native';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  ListItem,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  spacing,
} from '@apexrn/ui';

import { about, countries, posts, roles, stats, type Profile } from './data';

interface ProfilePageProps {
  profile: Profile;
  onEdit: () => void;
}

export function ProfilePage({ profile, onEdit }: ProfilePageProps) {
  const country = countries.find((c) => c.value === profile.country)?.label;

  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
        <Avatar size="lg" name={profile.name} accessibilityLabel={`Profile photo of ${profile.name}`} />
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Text variant="display" numberOfLines={2} accessibilityRole="header">
            {profile.name}
          </Text>
          <Text variant="mono" tone="muted">
            @{profile.handle}
            {country ? ` · ${country}` : ''}
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {roles.map((role) => (
          <Badge key={role.label} variant={role.variant} label={role.label} />
        ))}
      </View>

      <Text>{profile.bio}</Text>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {stats.map((stat) => (
          <Card key={stat.label} style={{ flex: 1 }} accessibilityLabel={`${stat.value} ${stat.label}`}>
            <Text variant="title">{stat.value}</Text>
            <Text variant="label" tone="muted">
              {stat.label}
            </Text>
          </Card>
        ))}
      </View>

      <Button variant="outline" onPress={onEdit}>
        Edit profile
      </Button>

      <Tabs defaultValue="posts">
        <TabsList>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" style={{ gap: spacing.md, paddingTop: spacing.lg }}>
          {posts.map((post) => (
            <Card key={post.id}>
              <CardContent style={{ gap: spacing.sm }}>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
                <Text variant="mono" tone="muted">
                  {`${post.meta} ago · ${post.replies} replies`}
                </Text>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="about" style={{ paddingTop: spacing.lg }}>
          <Card>
            {about.map((row, i) => (
              <View key={row.title}>
                {i > 0 ? <Separator /> : null}
                <ListItem title={row.title} meta={row.value} />
              </View>
            ))}
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
