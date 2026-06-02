import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="community-wrapper fade-in">
      <div class="header-row">
        <h3>Moderación de Comunidad</h3>
        <p class="subtitle">Supervisa las publicaciones y comentarios en la red social interna</p>
      </div>

      <div *ngIf="loading()" class="loading-state">
        <span class="spinner"></span>
        <p>Cargando feed social...</p>
      </div>

      <div *ngIf="!loading() && posts().length === 0" class="empty-state glass-panel">
        <p>No hay publicaciones activas en la red social.</p>
      </div>

      <div *ngIf="!loading() && posts().length > 0" class="feed-container">
        <div *ngFor="let post of posts()" class="post-card glass-panel fade-in">
          
          <!-- POST HEADER -->
          <div class="post-header">
            <div class="author-info">
              <div class="avatar">{{ post.autor_nombre.substring(0,1).toUpperCase() }}</div>
              <div class="details">
                <span class="author-name">{{ post.autor_nombre }}</span>
                <span class="post-date">{{ formatDate(post.fecha_creacion) }}</span>
              </div>
            </div>
            
            <button (click)="deletePost(post._id)" class="btn btn-danger btn-sm-moderation" title="Borrar publicación de la comunidad">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Borrar Post
            </button>
          </div>

          <!-- POST BODY -->
          <div class="post-body">
            <p class="post-text">{{ post.texto }}</p>
            
            <div *ngIf="post.imagen_url" class="post-image-wrapper">
              <img [src]="post.imagen_url" alt="Publicación" class="post-image" />
            </div>
          </div>

          <!-- POST METRICS -->
          <div class="post-metrics">
            <span class="metric-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="metric-icon red-fill">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {{ post.likes }} Likes
            </span>
            <button (click)="toggleComments(post._id)" class="metric-item btn-comments-toggle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="metric-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {{ post.comentarios?.length || 0 }} Comentarios
              <span class="arrow-icon" [class.rotated]="expandedPosts().has(post._id)">▼</span>
            </button>
          </div>

          <!-- POST COMMENTS SECTION -->
          <div *ngIf="expandedPosts().has(post._id)" class="comments-section fade-in">
            <h5 class="comments-header">Comentarios Registrados</h5>
            
            <div *ngIf="!post.comentarios || post.comentarios.length === 0" class="empty-comments">
              <p>Esta publicación aún no tiene comentarios.</p>
            </div>

            <div *ngIf="post.comentarios && post.comentarios.length > 0" class="comments-list">
              <div *ngFor="let comment of post.comentarios; let idx = index" class="comment-item glass-panel">
                <div class="comment-meta">
                  <span class="comment-author">{{ comment.autor_nombre }}</span>
                  <span class="comment-date">{{ formatDate(comment.fecha) }}</span>
                </div>
                <div class="comment-content">
                  <p class="comment-text">{{ comment.texto }}</p>
                  
                  <button (click)="deleteComment(post._id, idx)" class="btn-delete-comment" title="Borrar comentario">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="delete-comment-icon">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  `,
  styles: [`
    .community-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .header-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .header-row h3 {
      font-size: 20px;
      font-weight: 600;
    }

    .subtitle {
      font-size: 13.5px;
      color: var(--text-secondary);
    }

    .feed-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
    }

    .post-card {
      padding: 30px;
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .post-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--glass-border);
      padding-bottom: 16px;
    }

    .author-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--primary), var(--secondary));
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: #fff;
    }

    .details {
      display: flex;
      flex-direction: column;
    }

    .author-name {
      font-size: 14.5px;
      font-weight: 600;
    }

    .post-date {
      font-size: 11.5px;
      color: var(--text-muted);
    }

    .btn-sm-moderation {
      padding: 8px 16px;
      font-size: 12.5px;
    }

    .btn-icon {
      width: 14px;
      height: 14px;
    }

    .post-body {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .post-text {
      font-size: 15px;
      color: var(--text-primary);
      line-height: 1.6;
    }

    .post-image-wrapper {
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--glass-border);
      max-height: 400px;
    }

    .post-image {
      width: 100%;
      height: auto;
      object-fit: cover;
    }

    .post-metrics {
      display: flex;
      align-items: center;
      gap: 24px;
      border-top: 1px solid var(--glass-border);
      padding-top: 16px;
      font-size: 13.5px;
      color: var(--text-secondary);
    }

    .metric-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .metric-icon {
      width: 16px;
      height: 16px;
    }

    .red-fill {
      color: var(--danger);
    }

    .btn-comments-toggle {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      font-weight: 500;
      transition: color var(--transition-fast);
    }

    .btn-comments-toggle:hover {
      color: var(--text-primary);
    }

    .arrow-icon {
      font-size: 9px;
      transition: transform var(--transition-fast);
    }

    .arrow-icon.rotated {
      transform: rotate(180deg);
    }

    /* COMMENTS SECTION */
    .comments-section {
      background: rgba(0,0,0,0.15);
      border-top: 1px solid var(--glass-border);
      padding-top: 20px;
      margin-top: 10px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .comments-header {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--text-secondary);
      border-left: 2px solid var(--primary);
      padding-left: 8px;
    }

    .empty-comments {
      color: var(--text-muted);
      font-size: 12.5px;
      padding: 10px;
      text-align: center;
    }

    .comments-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .comment-item {
      padding: 12px 16px;
      border-radius: 14px;
      background: rgba(255,255,255,0.005);
      border-color: rgba(255,255,255,0.03);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .comment-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      color: var(--text-muted);
    }

    .comment-author {
      font-weight: 600;
      color: var(--text-secondary);
    }

    .comment-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .comment-text {
      font-size: 13px;
      color: var(--text-primary);
      line-height: 1.5;
    }

    .btn-delete-comment {
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--text-muted);
      border-radius: 6px;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition-fast);
    }

    .btn-delete-comment:hover {
      background-color: var(--danger-glow);
      color: var(--danger);
    }

    .delete-comment-icon {
      width: 14px;
      height: 14px;
    }

    .loading-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 250px;
      color: var(--text-muted);
      gap: 12px;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class CommunityModerationComponent implements OnInit {
  private readonly dataService = inject(DataService);

  readonly posts = signal<any[]>([]);
  readonly loading = signal<boolean>(true);
  readonly expandedPosts = signal<Set<string>>(new Set());

  ngOnInit(): void {
    this.loadFeed();
  }

  loadFeed(): void {
    this.loading.set(true);
    this.dataService.getPosts(50).subscribe({
      next: (data) => {
        this.posts.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  toggleComments(postId: string): void {
    const active = this.expandedPosts();
    const updated = new Set(active);
    if (updated.has(postId)) {
      updated.delete(postId);
    } else {
      updated.add(postId);
    }
    this.expandedPosts.set(updated);
  }

  deletePost(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar permanentemente esta publicación del feed de la comunidad?')) return;
    this.dataService.deletePost(id).subscribe({
      next: () => this.loadFeed(),
      error: (err) => alert(err.error?.error || 'Error al eliminar la publicación.')
    });
  }

  deleteComment(postId: string, commentIndex: number): void {
    if (!confirm('¿Estás seguro de que deseas eliminar permanentemente este comentario de la publicación?')) return;
    this.dataService.deleteComment(postId, commentIndex).subscribe({
      next: () => this.loadFeed(),
      error: (err) => alert(err.error?.error || 'Error al eliminar el comentario.')
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  }
}
