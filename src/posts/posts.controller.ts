import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { CreatePostDto } from './types';
import { Delete } from '@nestjs/common';

@Controller('posts')
export class PostsController {
  @Get(':user')
  getUsersPosts(@Param('user') user: string): any[] {
    console.log('user ', user, ' entered!2');
    return [
      { id: 1, title: 'post1' },
      { id: 2, title: 'post2' },
    ];
  }

  @Post()
  async publishPost(@Body() createPostDto: CreatePostDto) {
    console.log('Publishing post:', createPostDto);
    return { id: 1, ...createPostDto };
  }

  @Put(':postId')
  async updatePost(
    @Param('postId') postId: string,
    @Body() updatePostDto: Partial<CreatePostDto>,
  ) {
    console.log(`Updating post ${postId}:`, updatePostDto);
    return { id: postId, ...updatePostDto };
  }

  @Delete(':postId')
  async deletePost(@Param('postId') postId: string) {
    console.log(`Deleting post ${postId}`);
    return { message: `Post ${postId} deleted` };
  }
}
