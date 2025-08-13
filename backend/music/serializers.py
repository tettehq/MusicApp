
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Song, Playlist
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ('id','username','password')
    def create(self, validated_data):
        user = User(username=validated_data['username'])
        user.set_password(validated_data['password'])
        user.save()
        return user
class SongSerializer(serializers.ModelSerializer):
    audio_file_url = serializers.SerializerMethodField()

    class Meta:
        model = Song
        fields = ('id', 'title', 'artist', 'audio_file', 'audio_file_url', 'created_at')
        extra_kwargs = {
            'audio_file': {'write_only': True}  # allow upload, but don’t return raw path
        }

    def get_audio_file_url(self, obj):
        request = self.context.get('request')
        if obj.audio_file and request:
            return request.build_absolute_uri(obj.audio_file.url)
        elif obj.audio_file:
            return obj.audio_file.url
        return ''
class PlaylistSerializer(serializers.ModelSerializer):
    songs = SongSerializer(many=True, read_only=True)
    song_ids = serializers.PrimaryKeyRelatedField(queryset=Song.objects.all(), many=True, write_only=True, required=False)
    class Meta:
        model = Playlist
        fields = ('id','name','songs','song_ids','created_at')
    def create(self, validated_data):
        song_ids = validated_data.pop('song_ids', [])
        user = self.context['request'].user
        playlist = Playlist.objects.create(user=user, **validated_data)
        if song_ids:
            playlist.songs.set(song_ids)
        return playlist
    def update(self, instance, validated_data):
        song_ids = validated_data.pop('song_ids', None)
        instance.name = validated_data.get('name', instance.name)
        instance.save()
        if song_ids is not None:
            instance.songs.set(song_ids)
        return instance
