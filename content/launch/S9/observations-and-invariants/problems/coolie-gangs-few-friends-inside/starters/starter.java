import java.io.*;
import java.util.*;

public class Main {
    // Friend pair i is (us[i], vs[i]), coolies counted from 1. Return the n gangs, each from 1 to k.
    static int[] makeGangs(int n, int k, int[] us, int[] vs) {
        // TODO: your code here
        int[] all = new int[n];
        Arrays.fill(all, 1);
        return all;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
