from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    mongodb_uri: str = "mongodb://10.60.184.61:27017"
    database_name: str = "puzzle_slider"

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
