import java.io.*;
import java.util.*;

public class Main {
    // n bags, at most k in one trip, coach d metres away. Return the total metres.
    static long walkedMetres(long n, long k, long d) {
        long trips = (n + k - 1) / k;  // viz: trips
        long forward = trips * d;  // viz: go
        long back = (trips - 1) * d;  // viz: back
        return forward + back;  // viz: total
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        long d = in.nextLong();
        System.out.println(walkedMetres(n, k, d));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
