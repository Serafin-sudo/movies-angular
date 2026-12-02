import unittest

import requests

from moviesproject import base

movie = {
    "title": "Lupin III",
    "subtitle": "Il castello di Cagliostro",
    "director": "Hayao Miyazaki",
    "description": "The Castle of Cagliostro ...",
}


class NewVisitorTest(unittest.TestCase):
    username = "username"
    password = "Mypass123"

    token = None

    @classmethod
    def ensure_user_exists(cls):
        login_data = {"username": cls.username, "password": cls.password}
        post_response = requests.post(
            f"{base.api_url}/dj-rest-auth/login/", json=login_data
        )
        if post_response.status_code == 200:
            cls.token = post_response.json()["key"]
            return

        registration_data = {
            "username": cls.username,
            "password1": cls.password,
            "password2": cls.password,
        }
        post_response = requests.post(
            f"{base.api_url}/dj-rest-auth/registration/", json=registration_data
        )
        if post_response.status_code == 201:
            cls.token = post_response.json()["key"]
            return

        raise Exception("Impossibile accedere con l'utente di test")

    def test_can_add_a_film_and_retrieve_it_later_then_delete(self):

        self.ensure_user_exists()

        auth_headers = {"Authorization": f"Token {self.token}"}

        post_response = requests.post(
            f"{base.api_url}/movies/",
            json=movie,
            headers=auth_headers,
        )
        pk = post_response.json()["id"]
        self.assertEqual(201, post_response.status_code)

        get_response = requests.get(f"{base.api_url}/movies/")
        self.assertEqual(200, get_response.status_code)
        movie_list = get_response.json()
        self.assertIn(movie["title"], [m["title"] for m in movie_list])
        self.assertIn(movie["director"], [m["director"] for m in movie_list])
        self.assertIn(movie["description"], [m["description"] for m in movie_list])

        delete_response = requests.delete(
            f"{base.api_url}/movies/{pk}/",
            headers=auth_headers,
        )
        self.assertEqual(204, delete_response.status_code)


if __name__ == "__main__":
    unittest.main()
